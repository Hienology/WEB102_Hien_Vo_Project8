export const academies = [
  { value: "Alpine Academy",                       color: "#0093cc", glow: "shadow-blue-400",    border: "border-blue-400"    },
  { value: "AMF1 Driver Development Programme",    color: "#006f62", glow: "shadow-emerald-600", border: "border-emerald-600" },
  { value: "Audi Driver Development Programme",    color: "#bb0a30", glow: "shadow-red-500",     border: "border-red-500"     },
  { value: "Ferrari Driver Academy",               color: "#ff0000", glow: "shadow-red-500",     border: "border-red-500"     },
  { value: "Haas Driver Development Program",      color: "#e6002b", glow: "shadow-red-500",     border: "border-red-500"     },
  { value: "Honda Formula Dream Project",          color: "#d6001c", glow: "shadow-red-600",     border: "border-red-600"     },
  { value: "McLaren Driver Development Programme", color: "#ff8700", glow: "shadow-orange-500",  border: "border-orange-500"  },
  { value: "Mercedes Junior Team",                 color: "#00a19c", glow: "shadow-cyan-400",    border: "border-cyan-400"    },
  { value: "Red Bull Junior Team",                 color: "#002f5f", glow: "shadow-blue-500",    border: "border-blue-500"    },
  { value: "Williams Driver Academy",              color: "#0055aa", glow: "shadow-blue-400",    border: "border-blue-400"    },
];

export function getAcademy(value) {
  return academies.find((a) => a.value === value) || { color: "#888888", glow: "shadow-gray-500", border: "border-gray-500" };
}
