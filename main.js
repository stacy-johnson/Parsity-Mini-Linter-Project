// Mini-Linter Project

let story = 'Last weekend, I took literally the most beautiful bike ride of my life. The route is called "The 9W to Nyack" and it actually stretches all the way from Riverside Park in Manhattan to South Nyack, New Jersey. It\'s really an adventure from beginning to end! It is a 48 mile loop and it basically took me an entire day. I stopped at Riverbank State Park to take some extremely artsy photos. It was a short stop, though, because I had a really long way left to go. After a quick photo op at the very popular Little Red Lighthouse, I began my trek across the George Washington Bridge into New Jersey.  The GW is actually very long - 4,760 feet! I was already very tired by the time I got to the other side.  An hour later, I reached Greenbrook Nature Sanctuary, an extremely beautiful park along the coast of the Hudson.  Something that was very surprising to me was that near the end of the route you actually cross back into New York! At this point, you are very close to the end.';

let overusedWords = ['really', 'very', 'basically'];

let unnecessaryWords = ['extremely', 'literally', 'actually'];

// Step 1

let storyWords = story.split(' ');

// Step 2

let storyWordLen = storyWords.length

console.log(storyWordLen);

// Step 3

let betterWords = storyWords.filter(function (wordInStoryWords) {
    return (unnecessaryWords.includes(wordInStoryWords) === false)
});

// console.log(betterWords);

// Step 4

let overusedWordsCount = storyWords.reduce(function (acc, wordElement) {
    if (overusedWords.includes(wordElement)) {
        if (acc[wordElement] === undefined) {
            acc[wordElement] = 1;
        } else {
            acc[wordElement] += 1;
        }
    }
    return acc;
}, {});

// console.log(overusedWordsCount);

// Step 5

let countSentences = storyWords.reduce((acc, element) => {
    if (element.includes('.') || element.includes('!')) {
        acc += 1;
    }
    return acc;
}, 0);


// Step 6

function sentenceSTATs() {
    console.log('There are', storyWordLen, 'words in the story');
    console.log('There are', countSentences, 'sentences in the story')
    overusedWords.forEach((element) => {
        console.log(element, 'was used', overusedWordsCount[element], 'times');
    })
}
sentenceSTATs();

// Step 7

console.log(betterWords.join(' '));


// Step 8 - 1

let newArray = []
let editedStory = storyWords.reduce((acc, element) => {
    if (!overusedWords.includes(element)) {
        newArray.push(element);
    } else {
        if (acc[element] === undefined) {
            acc[element] = 1;
            newArray.push(element);
        } else {
            acc[element] += 1;
            if (acc[element] % 2 != 0) {
                newArray.push(element)
            }
        }
    }
    return acc;
}, {})


// Step 8 - 2

function findMostUsedWord(array) {
    let wordsAndCountsObj = array.reduce((acc, element) => {
        if (acc[element] === undefined) {
            acc[element] = 1;
        } else {
            acc[element] += 1;
        }
        return acc;
    }, {});

    let currentMostUsedWord = ''
    array.reduce((acc, element) => {
        if (wordsAndCountsObj[element] > acc) {
            acc = wordsAndCountsObj[element];
            currentMostUsedWord = element;
        }
        return acc;

    }, 0)
    return currentMostUsedWord;
}

// console.log(findMostUsedWord(storyWords));

// Step 8 - 3

let replacementWords = { really: 'totally', very: 'super', basically: 'actally' }

let replaceStoryWords = storyWords.map((element) => {
    if (overusedWords.includes(element)) {
        element = replacementWords[element];
        return element;
    } else {
        return element;
    }
}
)


// console.log(replaceStoryWords);

