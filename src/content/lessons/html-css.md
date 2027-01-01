---
title: HTML and CSS
summary: Build a page with headings, lists, links, images and tables, then style it.
tools: web
---

A web page has three layers:

- **Content layer**: HTML, which holds the text and structure
- **Presentation layer**: CSS, which sets the look
- **Behaviour layer**: scripts such as JavaScript, which make it interactive

## A page
HTML uses **tags**. Most come in pairs, with a slash in the closing one.

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My school</title>
  </head>
  <body>
    <h1>Welcome</h1>
    <p>We teach <strong>computing</strong> in <em>Karachi</em>.</p>

    <h2>Subjects</h2>
    <ul>
      <li>Computer Science</li>
      <li>ICT</li>
    </ul>

    <a href="https://almairaaj.com" target="_blank">Visit Al Mairaaj</a>
  </body>
</html>
```

The **head** holds information about the page, such as its title. The **body** holds what people see.

| Tag | For |
| h1 to h6 | Headings, largest to smallest |
| p | A paragraph |
| ul, ol, li | A bulleted list, a numbered list, and each item |
| a | A link. `href` is the address |
| img | An image. `src` is the file and `alt` describes it for people who can't see it |
| table, tr, th, td | A table, a row, a heading cell and an ordinary cell |

## A table with a style
```html
<style>
  body { font-family: Arial, sans-serif; background-color: #eaf3f1; }
  h1 { color: #0f766e; text-align: center; }
  table { border-collapse: collapse; }
  th, td { border: 1px solid #0b3b3a; padding: 8px; }
  .top { background-color: #f2b441; }
</style>

<h1>Results</h1>
<table>
  <tr><th>Name</th><th>Mark</th></tr>
  <tr class="top"><td>Sara</td><td>92</td></tr>
  <tr><td>Ali</td><td>78</td></tr>
</table>
```

A CSS **rule** has a selector, then properties and values in curly brackets. `h1` selects every h1. `.top` selects everything with `class="top"`, and `#menu` selects the one element with `id="menu"`.

## Where CSS goes
- **Inline**: in the tag, with a `style` attribute. It affects one element.
- **Internal** (or embedded): in a `style` tag in the head. It affects one page.
- **External**: in a separate .css file linked with `<link rel="stylesheet" href="style.css">`. One file styles the whole site, so a change is made once.

If they disagree, inline styles normally win.

## File paths
Use a **relative** path such as `images/logo.png` for your own files. An absolute path such as `C:\Users\Ali\logo.png` works only on your computer.

# Terms
HTML :: The language that describes the content and structure of a web page.
CSS :: The language that sets the look of a web page.
Tag :: A word in angle brackets that marks part of a page, such as a heading.
Attribute :: Extra information inside a tag, such as href or src.
External stylesheet :: A separate CSS file that many pages can share.
Relative path :: The location of a file starting from the current page's folder.

# Quiz
? Which tag makes a numbered list?
+ ol
- ul
- li
- nl
! It stands for ordered list.
? What is the advantage of an external stylesheet?
+ One change updates every page that uses it
- It works without HTML
- It only affects one element
- It hides the page's source
! The pages all link to the same file.
? What is the alt attribute of an image for?
+ Describing the image when it can't be seen
- Setting its width
- Linking it to another page
- Choosing a second colour
! Screen readers read it aloud, and it shows if the image fails to load.
? In CSS, what does .card select?
+ Every element with class="card"
- The element with id="card"
- Every card tag
- The first element on the page
! A dot means a class and a hash means an id.
