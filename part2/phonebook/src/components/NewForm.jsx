export const NewForm = (props ) => {

    const { handleSubmit, newContact, handleChangeName, handleChangePhone } = props;
    return (
        <form onSubmit={handleSubmit}>
            <div>name: <input value={newContact.name} onChange={handleChangeName} /></div>
            <div>number: <input value={newContact.number} onChange={handleChangePhone} /></div>
            <div>
                <button type="submit" >add</button>
            </div>
        </form>
    )
}