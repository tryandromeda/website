Save this as `main.ts`.

```ts
for (let value = 1; value <= 30; value++) {
  if (value % 15 === 0) console.log("FizzBuzz");
  else if (value % 3 === 0) console.log("Fizz");
  else if (value % 5 === 0) console.log("Buzz");
  else console.log(value);
}
```

## Run

```sh
andromeda run main.ts
```

The program prints numbers from 1 to 30. Multiples of three become `Fizz`, multiples of five become `Buzz`, and multiples of both become `FizzBuzz`.

## What the example uses

The loop and arithmetic are JavaScript language features. `console.log` comes from the host's Console extension. This distinction matters when [embedding Core](/docs/embedding), where a console exists only if the host installs it.
