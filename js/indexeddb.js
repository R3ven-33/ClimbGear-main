// IndexedDB utility for persistent image storage
class ImageStorageDB {
    constructor() {
        this.dbName = 'ClimbGearImages';
        this.version = 1;
        this.storeName = 'images';
        this.db = null;
    }

    // Initialize IndexedDB
    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.db = request.result;
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(this.storeName)) {
                    const store = db.createObjectStore(this.storeName, { keyPath: 'id' });
                    store.createIndex('equipmentId', 'equipmentId', { unique: false });
                }
            };
        });
    }

    // Store image data
    async storeImage(equipmentId, imageData, fileName, fileType) {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);

            const imageRecord = {
                id: `${equipmentId}_${Date.now()}`, // Unique ID combining equipment ID and timestamp
                equipmentId: equipmentId,
                data: imageData, // Base64 data URL
                fileName: fileName,
                fileType: fileType,
                timestamp: Date.now()
            };

            const request = store.add(imageRecord);

            request.onsuccess = () => resolve(imageRecord.id);
            request.onerror = () => reject(request.error);
        });
    }

    // Get image data by equipment ID
    async getImage(equipmentId) {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const index = store.index('equipmentId');

            const request = index.get(equipmentId);

            request.onsuccess = () => {
                if (request.result) {
                    resolve(request.result.data); // Return the base64 data URL
                } else {
                    resolve(null); // No image found
                }
            };
            request.onerror = () => reject(request.error);
        });
    }

    // Update image for equipment
    async updateImage(equipmentId, imageData, fileName, fileType) {
        if (!this.db) await this.init();

        // First, delete existing image for this equipment
        await this.deleteImage(equipmentId);

        // Then store the new image
        return this.storeImage(equipmentId, imageData, fileName, fileType);
    }

    // Delete image by equipment ID
    async deleteImage(equipmentId) {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const index = store.index('equipmentId');

            const request = index.openCursor(IDBKeyRange.only(equipmentId));

            request.onsuccess = (event) => {
                const cursor = event.target.result;
                if (cursor) {
                    cursor.delete();
                    cursor.continue();
                } else {
                    resolve();
                }
            };
            request.onerror = () => reject(request.error);
        });
    }

    // Clear all images (for cleanup/testing)
    async clearAll() {
        if (!this.db) await this.init();

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.clear();

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }
}

// Create global instance
const imageStorage = new ImageStorageDB();

// Make it available globally
window.imageStorage = imageStorage;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    imageStorage.init().catch(console.error);
});
