export const sendMessage = async (fields: Record<string, FormDataEntryValue>) => {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...fields,
      access_key: "3ad8712e-b5d5-4e68-a4d4-a99b1b429c98",
      from_name: "drewxs.dev",
    }),
  });
  const { success, message } = await res.json();
  if (!success) throw new Error(message);
};
