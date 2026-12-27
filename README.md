# Student Entry Form

A React app where a teacher can add students with their age and grade, and review them in a table.

## Features

- Adds a student to the table and clears the form, ready for the next one.
- **Clear** empties the form without adding anything.
- **Remove** deletes one student from the table.
- Checks that the name isn't blank, the age is a whole number from 1 to 100, and a grade is selected.
- Works on phones and can be used with only a keyboard.

The list is kept in memory, so refreshing the page clears it.

## Built with

- React 18 (function components with hooks)
- Create React App
- Plain CSS

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xstudententry.git
cd xstudententry
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

- `src/App.js` keeps the list of students and has the functions that add and remove them.
- `src/components/StudentForm.js` keeps what is typed in the form. One change handler updates every field, using the field's `name`.
- `src/components/StudentList.js` shows the table, or "No students added yet." when the list is empty.

To change the grade options, edit `GRADES` in `src/components/StudentForm.js`.
