Logging tools, form libraries and analytics events often want data as one flat level of keys, such as `"user.address.city"`, instead of nested objects. Write `squashObject(obj, separator?)` that turns a nested object into a flat one, where each key is the path to a value with its parts joined by `separator` (a dot by default).

```ts
const event = {
  user: { id: 7, address: { city: "Lisbon" } },
  items: [{ sku: "A1" }, { sku: "B2" }],
  ok: true,
};

squashObject(event);
// {
//   "user.id": 7,
//   "user.address.city": "Lisbon",
//   "items.0.sku": "A1",
//   "items.1.sku": "B2",
//   "ok": true,
// }

squashObject({ a: { b: 1 } }, "/");
// { "a/b": 1 }
```

**Rules**

- Walk into **plain objects** (made with `{}` or `Object.create(null)`) and **arrays**. For arrays, the index is the key part (`"items.0"`).
- Every other value is a leaf and is copied as it is: numbers, strings, booleans, `null`, `undefined`, functions, and objects that are not plain, such as `Date` or `Map`.
- An empty object or empty array inside the input is kept as a value (`{ a: {} }` gives `{ a: {} }`), so no key is lost.
- Keep keys in the order they appear in the input.
- Do not change the input. An empty input gives `{}`.
