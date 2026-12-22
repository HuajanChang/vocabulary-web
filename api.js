function buildHeaders(secret, isJson = false) {
  const headers = { "X-App-Secret": secret };
  if (isJson) {
    headers["Content-Type"] = "application/json";
  }
  return headers;
}

export async function extractWordsRequest({
  baseUrl,
  secret,
  file,
  learnLanguage = "german", // 新增語言參數
  avoidWords = [],
  fallbackError = "Extraction failed"
}) {
  const formData = new FormData();
  formData.append("file", file);

  for (const word of avoidWords) {
    if (word) {
      formData.append("avoid_words_list", word);
    }
  }

  // 將 learnLanguage 帶入路徑參數
  const res = await fetch(`${baseUrl}/extract-words/${learnLanguage}`, {
    method: "POST",
    headers: buildHeaders(secret, false),
    body: formData
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || fallbackError);
  return data;
}

export async function saveWordsRequest({
  baseUrl,
  secret,
  payload,
  fallbackError = "Save failed"
}) {
  const res = await fetch(`${baseUrl}/words`, {
    method: "POST",
    headers: buildHeaders(secret, true),
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || fallbackError);
  return data;
}

export async function fetchSavedWordsRequest({
  baseUrl,
  secret,
  learnLanguage = "german", // 新增語言參數
  fallbackError = "Load failed"
}) {
  // 將 learnLanguage 帶入路徑參數
  const res = await fetch(`${baseUrl}/words/${learnLanguage}`, {
    headers: buildHeaders(secret, false)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || fallbackError);
  return data;
}

export async function deleteWordRequest({
  baseUrl,
  secret,
  word,
  meaning,
  learnLanguage = "german", // 新增語言參數
  fallbackError = "Delete failed"
}) {
  // 在 Query String 補上 learn_language
  const query = `word=${encodeURIComponent(word)}&meaning=${encodeURIComponent(meaning)}&learn_language=${encodeURIComponent(learnLanguage)}`;
  const res = await fetch(`${baseUrl}/words?${query}`, {
    method: "DELETE",
    headers: buildHeaders(secret, false)
  });
  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.detail || fallbackError);
  }
}
