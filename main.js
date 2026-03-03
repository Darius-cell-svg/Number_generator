
let numbers = [];


function getRandomNumber() {
    return Math.floor(Math.random() * 100);
}


for (let i = 0; i < 30; i++) {
    numbers.push(getRandomNumber());
}


function createTable(dataArray) {
    let table = '<table>';
    let index = 0;
    
    for (let row = 0; row < 5; row++) {
        table += '<tr>';
        
        for (let col = 0; col < 6; col++) {
            if (index < dataArray.length) {
                let number = dataArray[index];
                
                let className = number >= 50 ? 'class="orange"' : '';
                table += `<td ${className}>${number}</td>`;
            }
            index++;
        }
        
        table += '</tr>';
    }
    
    table += '</table>';
    return table;
}


function addNumber() {
    
    let newNumber = getRandomNumber();
    
    
    numbers.push(newNumber);
    
    
    if (numbers.length > 30) {
        numbers.shift();
    }
    
    
    document.getElementById('table-container').innerHTML = createTable(numbers);
}


document.getElementById('table-container').innerHTML = createTable(numbers);