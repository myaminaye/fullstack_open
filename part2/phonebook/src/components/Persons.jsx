export const Persons = (props) => {
    const { filteredPersons , onDelete} = props;
   
    return (
        <ul>
            {
                filteredPersons.map((person) => <li key={person.id}>
                    {person.name} - {person.number}
                    <button id="deletePerson" onClick={() => onDelete(person.id)}>delete</button>
                    <pre id="log"></pre>
                </li>)
            }
        </ul>
    )
}