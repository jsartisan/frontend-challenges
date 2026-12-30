<!--info-header-start--><h1>Multi-Stepper Component <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23react-999" alt="#react"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23components-999" alt="#components"/> <img src="https://img.shields.io/badge/-%23ui--coding-999" alt="#ui-coding"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/434-multi-stepper-component" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Create a reusable **Multi-Stepper** UI component in React + TypeScript.

The component visually represents a sequence of steps (like a checkout wizard) and exposes imperative helpers to move forward/backward.

### Requirements

1. **Props**

   ```ts
   interface StepperProps {
     steps: string[];           // Step titles / labels
     initialStep?: number;      // default 0
     onChange?: (index: number) => void; // called after a step change
     allowSkip?: boolean;       // if true, clicking ahead skips steps
     vertical?: boolean;        // render vertically instead of horizontally
   }
   ```

2. **API** – the component must forward a ref exposing:

   ```ts
   interface StepperRef {
     next: () => void;
     prev: () => void;
     goTo: (index: number) => void;
     reset: () => void;
   }
   ```

3. **Behaviour**
   * Highlight the **current** step.
   * Disable `prev` on first step and `next` on last step.
   * Emit `onChange` every time the active step changes.
   * If `allowSkip` is `false`, clicking a future step does **nothing**.
   * When `vertical` is `true`, render the steps top-to-bottom, otherwise left-to-right.

4. **Accessibility**
   * Use semantic buttons for step controls.
   * Provide `aria-current="step"` on the active step.

### Example Usage

```tsx
const Wizard = () => {
  const stepperRef = useRef<StepperRef>(null);

  return (
    <>
      <Stepper ref={stepperRef} steps={["Cart", "Address", "Payment", "Review"]} />
      <button onClick={() => stepperRef.current?.prev()}>Back</button>
      <button onClick={() => stepperRef.current?.next()}>Next</button>
    </>
  );
};
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,434,react-ts&title=434%20-%20Multi-Stepper%20Component%20-%20react-ts&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A434+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->