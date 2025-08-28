// src/styles.ts
export const backgroundColor = "#e0e5ec"
const shadowLight = "#ffffff"
const shadowDark = "#a3b1c6"

export const neumorphism = {
  raised: {
    background: backgroundColor,
    borderRadius: "15px",
    boxShadow: `7px 7px 14px ${shadowDark}, -7px -7px 14px ${shadowLight}`,
    transition: "all 0.2s ease-in-out",
  },
  inset: {
    background: backgroundColor,
    borderRadius: "15px",
    boxShadow: `inset 7px 7px 14px ${shadowDark}, inset -7px -7px 14px ${shadowLight}`,
  },
}
