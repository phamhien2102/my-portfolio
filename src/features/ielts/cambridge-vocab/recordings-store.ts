/** IndexedDB clips for Cambridge Vocab speaking practice (too large for localStorage). */

const DB_NAME = "cambridge-vocab-recordings";
const DB_VERSION = 1;
const STORE = "clips";
const EVENT = "cambridge-vocab-recordings-change";

export type CvRecording = {
  id: string;
  mime: string;
  durationSec: number;
  blob: Blob;
  updatedAt: number;
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("indexedDB unavailable"));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("indexedDB open failed"));
  });
}

function notify() {
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeCvRecordings(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

export async function getCvRecording(id: string): Promise<CvRecording | null> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readonly");
      const request = tx.objectStore(STORE).get(id);
      request.onsuccess = () => {
        const row = request.result as CvRecording | undefined;
        resolve(row?.blob instanceof Blob ? row : null);
      };
      request.onerror = () => reject(request.error ?? new Error("get failed"));
    });
  } catch {
    return null;
  }
}

export async function putCvRecording(id: string, blob: Blob, durationSec: number) {
  try {
    const db = await openDb();
    const row: CvRecording = {
      id,
      mime: blob.type || "audio/webm",
      durationSec,
      blob,
      updatedAt: Date.now(),
    };
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("put failed"));
      tx.objectStore(STORE).put(row);
    });
    notify();
  } catch {
    /* private mode / quota */
  }
}

export async function deleteCvRecording(id: string) {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("delete failed"));
      tx.objectStore(STORE).delete(id);
    });
    notify();
  } catch {
    /* ignore */
  }
}

export async function clearAllCvRecordings() {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("clear failed"));
      tx.objectStore(STORE).clear();
    });
    notify();
  } catch {
    /* ignore */
  }
}

/** Delete speaking clips whose ids match the predicate. */
export async function clearCvRecordingsMatching(match: (id: string) => boolean) {
  try {
    const db = await openDb();
    const ids = await new Promise<string[]>((resolve, reject) => {
      const tx = db.transaction(STORE, "readonly");
      const request = tx.objectStore(STORE).getAllKeys();
      request.onsuccess = () => {
        resolve(
          (request.result as IDBValidKey[])
            .filter((key): key is string => typeof key === "string")
            .filter(match),
        );
      };
      request.onerror = () => reject(request.error ?? new Error("list failed"));
    });
    if (ids.length === 0) return;
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("delete matched failed"));
      const store = tx.objectStore(STORE);
      for (const id of ids) store.delete(id);
    });
    notify();
  } catch {
    /* ignore */
  }
}
