let a = [
    {'id': 1,
'title': "Introduction to JavaScript",
'description': "JavaScript is a programming language",
'imageUrl': "https://repository-images.githubusercontent.com/539560750/278d0bbf-6aaf-4f38-a18f-e328305bcd7b",
'link': "https://javascript.info/"
}, 
{'id': 2,
'title': "DOM model",
'description': "DOM model of wed page",
'imageUrl': "https://upload.wikimedia.org/wikipedia/commons/5/5a/DOM-model.svg",
'link': "https://en.wikipedia.org/wiki/Document_Object_Model"
}, {'id': 3,
'title': "HTML",
'description': "HTML is markup language for web pages",
'imageUrl': "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEc9A_S6BPxCDRp5WjMFEfXrpCu1ya2OO-Lw&s",
'link': "https://uk.wikipedia.org/wiki/HTML"
}, {'id': 4,
'title': "CSS",
'description': "CSS is a style sheet language",
'imageUrl': "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Official_CSS_Logo.svg/250px-Official_CSS_Logo.svg.png",
'link': "https://en.wikipedia.org/wiki/CSS"
}, {'id': 5,
'title': "XML",
'description': "Extensible Markup Language (XML) is a markup language and file format for storing, transmitting, and reconstructing data.",
 'imageUrl': "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Extensible_Markup_Language_%28XML%29_logo.svg/500px-Extensible_Markup_Language_%28XML%29_logo.svg.png",
}, ];


function RenderCard(a){
    const main = document.getElementsByTagName("main")[0];
    main.innerHTML = "";

    for (let i of a) {
        const card = document.createElement('div');
        card.classList.add('card');
        const img = document.createElement('img');
        const title = document.createElement('h3');
        const desc = document.createElement('p');
        

        img.src = i.imageUrl;
        img.setAttribute('width', 200);
        img.setAttribute('height', 200);
        title.textContent = i.title;
        desc.textContent = i.description;

        card.append(img);
        card.append(title);
        card.append(desc);

        if (i.link) {
            const link = document.createElement('a');
            link.href = i.link;
            link.textContent = i.link;
            card.append(link)
        }

        card.addEventListener('mouseenter', () => {
            card.classList.add('active');
        });

        card.addEventListener('mouseleave', () => {
            card.classList.remove('active');
        });

        card.addEventListener('click', () => {
            confirm(`Card is clicked?`);
        });

        main.append(card);
    }
    
}


RenderCard(a);

const totalCharacters = a.reduce((sum, i) => {
    return sum + i.title.length;
}, 0);
console.log('Total characters in titles:', totalCharacters);

const sorted = a.sort((a, b) => {
    return a.title < b.title;
});

console.log('Sorted:', sorted);

const filter = a.filter(i => i.description.toLowerCase().includes("language"));

console.log('Cards containing "language":', filter);

const titles = a.map(i => i.title);

console.log('Titles:', titles);