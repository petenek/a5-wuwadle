# A5
## Authors
Names: [Peter Nguyen]

Emails: [peten16@uci.edu]

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
Angular


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
1. Open terminal
2. cd wuwadle
3. npm install
4. ng serve (Requires angular installed)
5. Open http://localhost:4200



3. How long, in hours, did it take you to complete this assignment?
20-24 hours


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference
https://angular.dev/overview
https://www.npmjs.com/package/idb-keyval
claude.ai

Example queries:
"Do you think a browser game like this could fit all requirements"
"What css tag allows me to align left without alighning other components in the container?"
"Would it be a bad idea to change normal chest from 9% mythic 1% legendary to 2% legendary 8% mythic"
"How should I go about Rover having 2 genders and 4 elements"

5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
I did not consult any other individuals about this assignment.



## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

11/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
I created dark navy color scheme with an anime background. I customized buttons, search bars, and guessing rows according to my color scheme. I included CSS components like hover effects, padding, and rounded corners.



### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
I had 3 main re-usable components including GuessSearch, GuessHeader, and GuessRow. GuessSearch handles searching, GuessHeader handles labeling, and GuessRow handles the hint display. I made these re-usable in order to reduce code between daily and unlimited.



9. pages.
My website contains 4 main pages: Daily, Unlimited, Chests, and Stats. Daily and Unlimited present the main game, Chests presents a gacha opportunity, Stats represents your playing stats and character collection.



10. interactive feature(s).
Users can search and guess through a Wordle-like game. There are ways to collect characters through playing the game and collecting currency.



### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.
My advanced feature is saving data through IndexedDB, specfiicaly using the idb-keyval library. My website saves each day's guesses, coin balance, statistics, and character collection. This is done through a JSON object. This impacts the user experience by giving the user the feeling of collecting and allowing them to close the tab in the middle of guessing.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

I implemented responsive design in this website. I decided to use this principle because this game is meant to be played quickly. Sometimes you want to quickly hop on your phone and do the daily or open a tab on your computer when you're bored. I wanted to make sure a user can access the website with a nice UI on any device. Specifically, responsive design is shown in the organization of the guessing rows, headers, and character collections.