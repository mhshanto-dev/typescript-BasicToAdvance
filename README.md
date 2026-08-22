# TypeScript Project Setup

এই README-তে একটি **basic TypeScript project** শুরু করার জন্য প্রয়োজনীয় command এবং প্রতিটি command-এর কাজ ধাপে ধাপে দেখানো হয়েছে।

---

## 🚀 TypeScript Project Setup Flow

```text
npm init -y
      ↓
package.json তৈরি
      ↓
npm install typescript --save-dev
      ↓
TypeScript project-এ install
      ↓
npx tsc --init
      ↓
tsconfig.json তৈরি
      ↓
npx tsc --watch
      ↓
TypeScript Compiler automatic Watch Mode-এ
```

---

# 📌 Setup Commands

## 1. Initialize Node.js Project

```bash
npm init -y
```

### কাজ কী?

এই command দিয়ে একটি নতুন Node.js project initialize করা হয়।

এর ফলে:

```text
package.json
```

file তৈরি হয়।

`package.json`-এর মধ্যে project-এর information এবং installed packages-এর information থাকে।

---

## 2. Install TypeScript

```bash
npm install typescript --save-dev
```

### কাজ কী?

এই command দিয়ে আমাদের project-এর মধ্যে **TypeScript install** করা হয়।

`--save-dev` অর্থ TypeScript-কে **development dependency** হিসেবে রাখা হবে।

এর ফলে সাধারণত:

```text
node_modules/
package-lock.json
package.json
```

তৈরি/পরিবর্তন হবে।

---

## 3. Create TypeScript Configuration

```bash
npx tsc --init
```

### কাজ কী?

এই command দিয়ে:

```text
tsconfig.json
```

file তৈরি হয়।

`tsconfig.json` হলো TypeScript compiler-এর **configuration file**।

এখানে আমরা TypeScript compiler-কে বিভিন্ন instruction দিতে পারি।

যেমন:

* কোন JavaScript version-এর জন্য compile করবে
* কোন module system ব্যবহার করবে
* কোন folder compile করবে
* কোন folder বাদ দেবে
* strict checking চালু থাকবে কি না
* JavaScript output কোথায় যাবে

---

## 4. Start TypeScript Watch Mode

```bash
npx tsc --watch
```

### কাজ কী?

এই command TypeScript compiler-কে **Watch Mode**-এ চালু করে।

এর অর্থ:

> আমি আমার `.ts` file-এ কোনো পরিবর্তন করলে TypeScript compiler automatically আবার compile করবে।

উদাহরণ:

```text
index.ts
   ↓
TypeScript Compiler
   ↓
index.js
```

আমি যদি `index.ts` পরিবর্তন করি:

```text
index.ts পরিবর্তন
      ↓
Compiler change detect করবে
      ↓
Automatically compile করবে
      ↓
index.js update হবে
```

---

# 🧠 Complete Setup

একটি নতুন TypeScript project তৈরি করার সময় commandগুলো এই order-এ চালাতে পারি:

```bash
npm init -y
```

তারপর:

```bash
npm install typescript --save-dev
```

তারপর:

```bash
npx tsc --init
```

সবশেষে:

```bash
npx tsc --watch
```

---

# 📂 Basic Project Structure

Setup করার পর project সাধারণত এমন হতে পারে:

```text
my-typescript-project/
│
├── node_modules/
│
├── src/
│   └── index.ts
│
├── package-lock.json
├── package.json
└── tsconfig.json
```

---

# 🔄 পুরো Process এক নজরে

```text
                 TypeScript Project
                         │
                         ↓
                  npm init -y
                         │
                         ↓
                  package.json
                         │
                         ↓
       npm install typescript --save-dev
                         │
                         ↓
                TypeScript Install
                         │
                         ↓
                 npx tsc --init
                         │
                         ↓
                  tsconfig.json
                         │
                         ↓
                npx tsc --watch
                         │
                         ↓
             Compiler Watch Mode
                         │
                         ↓
              .ts file পরিবর্তন
                         │
                         ↓
              Automatically Compile
                         │
                         ↓
                  .js file update
```

---

# 📝 Commands Summary

| Command                             | কাজ                                          |
| ----------------------------------- | -------------------------------------------- |
| `npm init -y`                       | Node.js project initialize করে               |
| `npm install typescript --save-dev` | Project-এ TypeScript install করে             |
| `npx tsc --init`                    | `tsconfig.json` তৈরি করে                     |
| `npx tsc --watch`                   | TypeScript compiler-কে Watch Mode-এ চালু করে |

---

# ⚡ Quick Setup

যদি শুধু commandগুলো মনে রাখতে চাই:

```bash
npm init -y
npm install typescript --save-dev
npx tsc --init
npx tsc --watch
```

---

## 🎯 মনে রাখার সহজ Logic

```text
npm init -y
    ↓
Project শুরু

npm install typescript --save-dev
    ↓
TypeScript আনা

npx tsc --init
    ↓
TypeScript-এর configuration তৈরি

npx tsc --watch
    ↓
Compiler চালু + পরিবর্তন automatically detect
```

> **Short Formula:**

```text
Initialize → Install → Configure → Watch
```

**`npm init -y` → `npm install typescript` → `npx tsc --init` → `npx tsc --watch`**

এই চারটি ধাপ মনে রাখলেই একটি basic TypeScript project setup করার পুরো flow পরিষ্কার থাকবে।
