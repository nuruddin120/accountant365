import {firebaseConfig} from './cloud-config.js';
import {splitSnapshot,digest,validateHead,planChanges,ConflictError} from './cloud-model.js';
const SDK='https://www.gstatic.com/firebasejs/13.4.0/';
export function configured(){return ['apiKey','authDomain','projectId','appId'].every(k=>typeof firebaseConfig[k]==='string'&&firebaseConfig[k]&&!firebaseConfig[k].includes('PASTE_'));}
export async function connect(){
  if(!configured())throw Error('Firebase setup is required. Edit cloud-config.js in GitHub, then redeploy.');
  const [app,A,F]=await Promise.all([import(SDK+'firebase-app.js'),import(SDK+'firebase-auth.js'),import(SDK+'firebase-firestore.js')]);
  const instance=app.initializeApp(firebaseConfig),auth=A.getAuth(instance),db=F.initializeFirestore(instance,{localCache:F.memoryLocalCache()});
  const head=uid=>F.doc(db,'users',uid,'workspace','head');
  const part=(uid,i)=>F.doc(db,'users',uid,'chunks',String(i));
  const readHead=async uid=>{const s=await F.getDocFromServer(head(uid));return s.exists()?validateHead(s.data()):null;};
  return {
    auth, onAuth:fn=>A.onAuthStateChanged(auth,fn),
    async login(email,password,remember){await A.setPersistence(auth,remember?A.browserLocalPersistence:A.browserSessionPersistence);return A.signInWithEmailAndPassword(auth,email,password);},
    async register(email,password,remember){await A.setPersistence(auth,remember?A.browserLocalPersistence:A.browserSessionPersistence);return A.createUserWithEmailAndPassword(auth,email,password);},
    verify:()=>A.sendEmailVerification(auth.currentUser),
    async refreshUser(){const u=auth.currentUser;if(!u)return null;await A.reload(u);await A.getIdToken(u,true);return auth.currentUser;},
    reset:email=>A.sendPasswordResetEmail(auth,email),logout:()=>A.signOut(auth),
    async load(uid){for(let attempt=0;attempt<3;attempt++){
      const h=await readHead(uid);if(!h)return {revision:0,json:null};
      const snaps=await Promise.all(h.hashes.map((_,i)=>F.getDocFromServer(part(uid,i))));
      const after=await readHead(uid);if(!after||after.revision!==h.revision)continue;
      const strings=snaps.map(s=>s.exists()?s.data().payload:null);
      if(strings.some(s=>typeof s!=='string'))throw Error('Cloud data is incomplete. No data was overwritten.');
      const hashes=await Promise.all(strings.map(digest));if(hashes.some((v,i)=>v!==h.hashes[i]))throw Error('Cloud data integrity check failed.');
      return {revision:h.revision,json:strings.join('')};
    }throw Error('Workspace changed during download. Please retry.');},
    async save(uid,expected,json){const parts=splitSnapshot(json),hashes=await Promise.all(parts.map(digest));return F.runTransaction(db,async tx=>{
      const snap=await tx.get(head(uid)),old=snap.exists()?validateHead(snap.data()):null;
      if((old?.revision||0)!==expected)throw new ConflictError();
      const {write,remove}=planChanges(old?.hashes||[],hashes);
      if(old&&!write.length&&!remove.length)return old.revision;
      const revision=expected+1;for(const i of write)tx.set(part(uid,i),{payload:parts[i]});for(const i of remove)tx.delete(part(uid,i));
      tx.set(head(uid),{revision,hashes,updatedAt:F.serverTimestamp()});return revision;
    });},
    watch(uid,fn,onError){return F.onSnapshot(head(uid),{includeMetadataChanges:true},s=>{if(!s.metadata.fromCache&&!s.metadata.hasPendingWrites)fn(s.exists()?s.data().revision:0);},onError);}
  };
}
