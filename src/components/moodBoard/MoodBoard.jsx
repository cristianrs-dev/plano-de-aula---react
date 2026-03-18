export function MoodBoardItem(props){
    return(
        <div className="mood-board-item" style={{backgroundColor:props.cor}}>
            <img className="mood-board-image" src={props.imagem} />
            <h3 className="mood-board-text">{props.descricao}</h3>
        </div>
    )
}


export function MoodBoard(){
    return(
        <div className="mood-board">
            <h1 className="mood-board-heading">Mood Board</h1>
            <MoodBoardItem
            cor="red"
            imagem="https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg"
            descricao="natureza"
            />
            <MoodBoardItem
            cor="red"
            imagem="https://cdn.freecodecamp.org/curriculum/labs/shore.jpg"
            descricao="natureza"
            />
            <MoodBoardItem
            cor="red"
            imagem="https://cdn.freecodecamp.org/curriculum/labs/grass.jpg"
            descricao="natureza"
            />

        </div>
    )
}

{/*
    https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg
https://cdn.freecodecamp.org/curriculum/labs/shore.jpg
https://cdn.freecodecamp.org/curriculum/labs/grass.jpg
https://cdn.freecodecamp.org/curriculum/labs/ship.jpg
https://cdn.freecodecamp.org/curriculum/labs/santorini.jpg
https://cdn.freecodecamp.org/curriculum/labs/pigeon.jpg*/}