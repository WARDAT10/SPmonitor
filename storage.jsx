import { 
    ref, 
    uploadBytes, 
    getDownloadURL, 
    deleteObject,
    listAll,
    uploadBytesResumable
  } from "firebase/storage";
  import { storage } from "./config";
  
  // Upload file
  export const uploadFile = async (file, path = 'uploads/') => {
    try {
      const storageRef = ref(storage, `${path}${Date.now()}_${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      return {
        success: true,
        url: downloadURL,
        path: snapshot.ref.fullPath,
        error: null
      };
    } catch (error) {
      return { success: false, url: null, path: null, error: error.message };
    }
  };
  
  // Upload with progress
  export const uploadFileWithProgress = (file, path = 'uploads/', onProgress) => {
    return new Promise((resolve, reject) => {
      const storageRef = ref(storage, `${path}${Date.now()}_${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);
      
      uploadTask.on('state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          if (onProgress) onProgress(progress);
        },
        (error) => {
          reject(error);
        },
        async () => {
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            resolve({
              success: true,
              url: downloadURL,
              path: uploadTask.snapshot.ref.fullPath
            });
          } catch (error) {
            reject(error);
          }
        }
      );
    });
  };
  
  // Delete file
  export const deleteFile = async (filePath) => {
    try {
      const fileRef = ref(storage, filePath);
      await deleteObject(fileRef);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };
  
  // List files in a folder
  export const listFiles = async (folderPath = 'uploads/') => {
    try {
      const listRef = ref(storage, folderPath);
      const result = await listAll(listRef);
      
      const files = await Promise.all(
        result.items.map(async (item) => {
          const url = await getDownloadURL(item);
          return {
            name: item.name,
            url,
            path: item.fullPath
          };
        })
      );
      
      return { success: true, files, error: null };
    } catch (error) {
      return { success: false, files: [], error: error.message };
    }
  };