export const Filter = ( props ) => {
    const { searchValue, setSearchValue } = props;

    const handleChangeSearch = (event) => {
        event.preventDefault();
        setSearchValue(event.target.value);
    }
    return (
        <>
            <span>Filter shown with </span>
            <input type='text' value={searchValue} onChange={handleChangeSearch} />
        </>
    )
}