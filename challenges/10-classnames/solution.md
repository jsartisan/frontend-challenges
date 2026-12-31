<Steps>

<Step title="Plan it before you code">

Try the challenge yourself first. If you're stuck, here's the idea in plain words, with no code yet.

`classNames` looks at each argument and decides which class names it contributes:

- A **string or number** is a class name as it is.
- An **object** contributes each key whose value is truthy.
- An **array** can hold any of these, even more arrays, so treat its items exactly like arguments.
- **Anything else** (`null`, `false`, `undefined` and so on) contributes nothing.

Collect the names in a list and join them with spaces. The steps below build this one input type at a time, and the tests show your progress.

</Step>

<Step title="Keep strings and numbers">

Start with the simplest inputs. Collect every argument into a `classes` array and join it with spaces at the end.

Only strings and numbers become class names. Checking `typeof` also drops the other types the tests pass in: `Symbol()`, `1n` (a BigInt), `true` and `false`. The `!arg` check skips falsy values like `null`, `undefined`, `""` and `0`.

<Sandpack>

```js index.js
export const classNames = (...args) => {
  const classes = [];

  args.forEach((arg) => {
    if (!arg) return;

    if (typeof arg === "string" || typeof arg === "number") {
      classes.push(arg);
    }
  });

  return classes.join(" ");
};
```

</Sandpack>

The string, falsy and empty tests pass. Objects and arrays are still ignored.

</Step>

<Step title="Add object keys whose value is truthy">

For an object, each key is a class name and its value decides whether to keep it. `Object.keys` returns the object's own string keys, so the `Map` in the tests contributes `cool` (a property set on it), and not its entries.

Note that `class1: []` is kept: an empty array is truthy.

<Sandpack>

```js index.js
export const classNames = (...args) => {
  const classes = [];

  args.forEach((arg) => {
    if (!arg) return;

    if (typeof arg === "string" || typeof arg === "number") {
      classes.push(arg);
      return;
    }

    if (typeof arg === "object") {
      Object.keys(arg).forEach((key) => {
        if (arg[key]) classes.push(key);
      });
    }
  });

  return classes.join(" ");
};
```

</Sandpack>

The object test passes. Arrays are objects too, so right now `["class1"]` gives the key `"0"`. That's the next step.

</Step>

<Step title="Flatten arrays with recursion">

An array can hold anything `classNames` accepts, including more arrays. Instead of writing a flatten step, call `classNames` on the array's items and keep the string it returns. Recursion handles any depth.

Check for arrays before the object check, since `typeof [] === "object"`. Skip the result when it's empty, or an array like `[null]` would add an extra space.

<Sandpack>

```js index.js
export const classNames = (...args) => {
  const classes = [];

  args.forEach((arg) => {
    if (!arg) return;

    if (typeof arg === "string" || typeof arg === "number") {
      classes.push(arg);
      return;
    }

    if (Array.isArray(arg)) {
      const inner = classNames(...arg);
      if (inner) classes.push(inner);
      return;
    }

    if (typeof arg === "object") {
      Object.keys(arg).forEach((key) => {
        if (arg[key]) classes.push(key);
      });
    }
  });

  return classes.join(" ");
};
```

</Sandpack>

All six tests pass. Each value is visited once, so the function runs in time proportional to the total number of values, nested ones included.

</Step>

</Steps>
