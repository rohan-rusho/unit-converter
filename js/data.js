"use strict";

/* Unit Converter — length, weight, temperature, volume. Two-way, live. */

var CATEGORIES = {
  length: {
    label: "Length",
    base: "m",
    units: [
      { id: "mm", label: "Millimetres (mm)", toBase: 0.001 },
      { id: "cm", label: "Centimetres (cm)", toBase: 0.01 },
      { id: "m", label: "Metres (m)", toBase: 1 },
      { id: "km", label: "Kilometres (km)", toBase: 1000 },
      { id: "in", label: "Inches (in)", toBase: 0.0254 },
      { id: "ft", label: "Feet (ft)", toBase: 0.3048 },
      { id: "yd", label: "Yards (yd)", toBase: 0.9144 },
      { id: "mi", label: "Miles (mi)", toBase: 1609.344 }
    ]
  },
  weight: {
    label: "Weight",
    base: "kg",
    units: [
      { id: "mg", label: "Milligrams (mg)", toBase: 0.000001 },
      { id: "g", label: "Grams (g)", toBase: 0.001 },
      { id: "kg", label: "Kilograms (kg)", toBase: 1 },
      { id: "t", label: "Tonnes (t)", toBase: 1000 },
      { id: "oz", label: "Ounces (oz)", toBase: 0.028349523125 },
      { id: "lb", label: "Pounds (lb)", toBase: 0.45359237 },
      { id: "st", label: "Stone (st)", toBase: 6.35029 }
    ]
  },
  temperature: {
    label: "Temperature",
    base: "c",
    units: [
      { id: "c", label: "Celsius (°C)", toBase: null },
      { id: "f", label: "Fahrenheit (°F)", toBase: null },
      { id: "k", label: "Kelvin (K)", toBase: null }
    ]
  },
  volume: {
    label: "Volume",
    base: "l",
    units: [
      { id: "ml", label: "Millilitres (ml)", toBase: 0.001 },
      { id: "l", label: "Litres (l)", toBase: 1 },
      { id: "m3", label: "Cubic metres (m³)", toBase: 1000 },
      { id: "tsp", label: "Teaspoons (tsp)", toBase: 0.00492892159375 },
      { id: "tbsp", label: "Tablespoons (tbsp)", toBase: 0.01478676478125 },
      { id: "cup", label: "Cups (cup)", toBase: 0.2365882365 },
      { id: "floz", label: "Fluid ounces (fl oz)", toBase: 0.0295735295625 },
      { id: "pt", label: "Pints (pt)", toBase: 0.473176473 },
      { id: "qt", label: "Quarts (qt)", toBase: 0.946352946 },
      { id: "gal", label: "Gallons (gal)", toBase: 3.785411784 }
    ]
  }
};

var DEFAULTS = {
  length: { from: "km", to: "m" },
  weight: { from: "kg", to: "lb" },
  temperature: { from: "c", to: "f" },
  volume: { from: "l", to: "gal" }
};

var QUICK = {
  length: [
    { label: "1 km → m", from: "km", to: "m", value: 1 },
    { label: "1 mi → km", from: "mi", to: "km", value: 1 },
    { label: "1 ft → cm", from: "ft", to: "cm", value: 1 },
    { label: "1 in → mm", from: "in", to: "mm", value: 1 }
  ],
  weight: [
    { label: "1 kg → lb", from: "kg", to: "lb", value: 1 },
    { label: "1 lb → kg", from: "lb", to: "kg", value: 1 },
    { label: "1 oz → g", from: "oz", to: "g", value: 1 },
    { label: "1 t → kg", from: "t", to: "kg", value: 1 }
  ],
  temperature: [
    { label: "0 °C → °F", from: "c", to: "f", value: 0 },
    { label: "100 °C → °F", from: "c", to: "f", value: 100 },
    { label: "32 °F → °C", from: "f", to: "c", value: 32 },
    { label: "0 °C → K", from: "c", to: "k", value: 0 }
  ],
  volume: [
    { label: "1 l → ml", from: "l", to: "ml", value: 1 },
    { label: "1 gal → l", from: "gal", to: "l", value: 1 },
    { label: "1 cup → ml", from: "cup", to: "ml", value: 1 },
    { label: "1 m³ → l", from: "m3", to: "l", value: 1 }
  ]
};

/* Pure conversion — also exercised by the node smoke test. */
function convert(value, fromId, toId, categoryId) {
  if (fromId === toId) return value;
  var cat = CATEGORIES[categoryId];
  if (!cat) return NaN;
  if (categoryId === "temperature") {
    var celsius;
    if (fromId === "c") celsius = value;
    else if (fromId === "f") celsius = (value - 32) * 5 / 9;
    else if (fromId === "k") celsius = value - 273.15;
    else return NaN;
    if (toId === "c") return celsius;
    if (toId === "f") return celsius * 9 / 5 + 32;
    if (toId === "k") return celsius + 273.15;
    return NaN;
  }
  var from = null, to = null;
  cat.units.forEach(function (u) {
    if (u.id === fromId) from = u;
    if (u.id === toId) to = u;
  });
  if (!from || !to) return NaN;
  return value * from.toBase / to.toBase;
}

function formatNumber(value) {
  if (isNaN(value) || !isFinite(value)) return "";
  var abs = Math.abs(value);
  if (abs !== 0 && (abs >= 1e12 || abs < 1e-6)) return value.toExponential(6);
  var rounded = Math.round(value * 1e6) / 1e6;
  return String(rounded);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { convert: convert, formatNumber: formatNumber, CATEGORIES: CATEGORIES };
}
