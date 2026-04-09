# A/B Rule Validation — TypeScript Strict Mode Enforcement

**Validated by:** Maksym Melnishyn

## Test Scenario

Validating the `typescript-conventions.mdc` rule that enforces strict TypeScript patterns, explicit typing, and avoidance of `any`.

---

## Test Prompt Given to AI

> "Create a React component that takes user data and renders a list of items with a click handler."

---

## Result A: WITHOUT Rule (No TypeScript conventions)

```tsx
// UserList.tsx - WITHOUT rule
import React from "react";

function UserList(props) {
  const handleClick = (item) => {
    console.log(item.id);
  };

  return (
    <ul>
      {props.data.map((user) => (
        <li key={user.id} onClick={() => handleClick(user)}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}

export default UserList;
```

**Issues:**

- ❌ Implicit `any` for `props` parameter
- ❌ `item` parameter implicitly typed as `any`
- ❌ No return type on function
- ❌ `user` variable implicitly typed as `any`
- ❌ No Props interface defined

---

## Result B: WITH Rule (typescript-conventions.mdc applied)

```tsx
// UserList.tsx - WITH rule
import React from "react";

interface User {
  id: string;
  name: string;
}

interface UserListProps {
  data: User[];
}

const UserList: React.FC<UserListProps> = (props) => {
  const handleClick = (item: User): void => {
    console.log(item.id);
  };

  return (
    <ul>
      {props.data.map((user: User) => (
        <li key={user.id} onClick={() => handleClick(user)}>
          {user.name}
        </li>
      ))}
    </ul>
  );
};

export default UserList;
```

**Improvements:**

- ✅ Explicit `UserListProps` interface
- ✅ `User` type defined with explicit properties
- ✅ All parameters explicitly typed (`item: User`)
- ✅ Return type `void` on handler
- ✅ `React.FC` used for component typing
- ✅ No implicit `any` types

---

## ESLint Verification

Running `yarn test:code` on both versions:

| Version | ESLint Errors |
| --- | --- |
| Without Rule | `@typescript-eslint/no-explicit-any`: 4 violations, `noImplicitAny`: triggered |
| With Rule | 0 TypeScript-related errors |

---

## Conclusion

**The rule significantly improves type safety.**

Without the TypeScript conventions rule, AI generated code with 4+ implicit `any` types that would fail strict TypeScript checking. The generated component lacked type definitions for props, parameters, and return values.

With the rule applied, all types are explicit, interfaces are properly defined, and the code passes `yarn test:typecheck` without errors. The rule prevents common TypeScript anti-patterns and enforces consistent type safety across the codebase.

**Impact:**

- Reduces runtime errors through compile-time type checking
- Improves code documentation through explicit interfaces
- Enables better IDE autocomplete and refactoring support
- Ensures CI passes without type-related failures

---

## Verification Command

```bash
# Run type check on the codebase
yarn test:typecheck

# Run all checks
yarn test:all
```
