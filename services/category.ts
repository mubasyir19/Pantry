export const getAllCategories = async () => {
  const res = fetch(`${process.env.NEXT_PUBLIC_API_MEAL}/categories.php`);
  const data = (await res).json();
  return data;
};
