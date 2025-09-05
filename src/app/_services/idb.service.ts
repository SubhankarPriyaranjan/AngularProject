import { Injectable } from '@angular/core';
import { DBSchema, IDBPDatabase, openDB } from 'idb';

@Injectable({
  providedIn: 'root'
})
export class IdbService {
private db: IDBPDatabase<any>;
  constructor() {
   // this.connectToDb();
  }

async connectToDb() {
  this.db = await openDB<any>('SmaketSolutionDB', 2, {
    upgrade(db) {
      db.createObjectStore('ContactStore', { keyPath: 'id', autoIncrement: true  });
      db.createObjectStore('LoginStore');
      db.createObjectStore('CommonStore', { keyPath: 'CommonData' });
      db.createObjectStore('BillingStore', { keyPath: 'BillingStoreId', autoIncrement: true });
      db.createObjectStore('InventoryStore');
    }
  })
}

addData(target: string, obj: any) {
  return this.db.put(target, obj);
}

addDataByKey(target: string, obj: any,key:any) {
  return this.db.put(target, obj,key);
}

async getData(target: string, keyName: string) {
  return await this.db.get(target, keyName);
}

async getAllData(targetStore: string) {
  return  await this.db.getAll(targetStore);
}

delete(target: string, keyName: string) {
  return this.db.delete(target, keyName)
}
/*
backgroundSync(target) {
  navigator.serviceWorker.ready
    .then((swRegistration) => swRegistration.sync.register(target))
    .catch(console.log);
}
*/
}
