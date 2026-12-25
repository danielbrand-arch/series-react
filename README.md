SERIES-REACT 

How to run:

1. Download the Necessary Files to your folder either through Cloning or Downloading.
2. After Opening the folder with the files you placed in, Run in the console where the folder is located: "npm install" without double quotation to install the Necessary remaining files.
3. Afterward, Type in the same Console: "npm run dev" To Run the Files on the computer, Which creates the LocalHost of the program that runs on your computer.
4. Go into your browser and type the LocalHost that it is located. Example: http://localhost:5173/
5. Your Done, You are able to use the program to your Heart's content.


Questions and Answers for Teacher:

1. While the Console did show it was going up, It was not updating in the program real time, Which prevents values from changing normally, Requiring UseState to order to allow changes mid use.
2. I used the ID of The Episode list itself instead of the usual Index of the JSON, Because SeasonList already made key for it, which doesn't require it's used. However, The ID of the episode was needed due to it being a list of seasons itself.
3. Changing the original Json itself Would mutate it's original values, losing Data that was stored on it, Which can lead to many bugs and annoyances, Compared to just using a copy, which simply borrows from the existing data and if changed in a middle, would simply read the original DATA again and make changes without issues.