/**
 * Saves data to Chrome's local storage.
 *
 * @param {string} key - The storage key.
 * @param {*} value - The data to save (must be JSON-serializable).
 * @returns {Promise<void>} A promise that resolves when the data is saved.
 */
export async function saveData(key, value) {
  try {
    await chrome.storage.local.set({ [key]: value });
    console.log(`Successfully saved key "${key}" to storage`);
  } catch (error) {
    console.error(`Error saving key "${key}" to storage:`, error);
    throw error;
  }
}

/**
 * Loads data from Chrome's local storage.
 *
 * @param {string} key - The storage key.
 * @returns {Promise<*>} The loaded data, or null if the key doesn't exist.
 */
export async function loadData(key) {
  try {
    const result = await chrome.storage.local.get(key);
    const value = result[key] ?? null;
    console.log(`Successfully loaded key "${key}" from storage`);
    return value;
  } catch (error) {
    console.error(`Error loading key "${key}" from storage:`, error);
    throw error;
  }
}

/**
 * Clears data from Chrome's local storage.
 *
 * @param {string} key - The storage key to remove.
 * @returns {Promise<void>} A promise that resolves when the data is cleared.
 */
export async function clearData(key) {
  try {
    await chrome.storage.local.remove(key);
    console.log(`Successfully cleared key "${key}" from storage`);
  } catch (error) {
    console.error(`Error clearing key "${key}" from storage:`, error);
    throw error;
  }
}
