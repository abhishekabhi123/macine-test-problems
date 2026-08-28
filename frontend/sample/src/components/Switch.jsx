import React, { Children } from "react";

export function CustomCase({ children }) {
  return <>{children}</>;
}

export function DefaultCase({ children }) {
  return <>{children}</>;
}

export default function Switch({ children, value }) {
  const childArray = React.Children.toArray(children);

  let defaultCase = null;

  for (const child of childArray) {
    // Capture default case (but don't return yet)
    if (child.type === DefaultCase) {
      defaultCase = child;
    }

    if (child.type === CustomCase) {
      const caseValue = child.props.value;

      const isMatch =
        typeof caseValue === "function"
          ? caseValue(value)
          : caseValue === value;

      if (isMatch) {
        return child; // 🚀 stop immediately (true switch behavior)
      }
    }
  }
  return defaultCase;
}
