<!--info-header-start--><h1>File Explorer <img src="https://img.shields.io/badge/-hard-de3d37" alt="hard"/> <img src="https://img.shields.io/badge/-%23react-999" alt="#react"/> <img src="https://img.shields.io/badge/-%23state--management-999" alt="#state-management"/> <img src="https://img.shields.io/badge/-%23nested--data-999" alt="#nested-data"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/407-file-explorer" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Create a **file explorer** like Google Drive in React that allows users to browse an arbitrarily nested folder/file hierarchy.

## Requirements

1. Define a suitable **data model** (in JSON) to represent folders and files.

   * Each folder can contain children (folders or files).
   * Files are leaf nodes.
2. Render the **current folder contents** as a grid of tiles.

   * Folders should be visually distinguishable from files.
   * Clicking a folder drills down into that folder.
   * Files are only displayed (no further action).
3. Display a **breadcrumb trail** at the top.

   * Clicking “Home” resets to the root folder.
   * Clicking an intermediate breadcrumb folder navigates back up to that level.
4. Support **unlimited nesting** based on the JSON data.
5. Use React state/hooks to manage navigation.
6. Prioritize **clean code and UX**.

## Bonus

* Add a **search bar** to filter visible files/folders in the current directory.
* Add a **“back” button** to return to the previously opened folder.
* Add basic **icons** for folders vs. files.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,407,react&title=407%20-%20File%20Explorer%20-%20react&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A407+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->