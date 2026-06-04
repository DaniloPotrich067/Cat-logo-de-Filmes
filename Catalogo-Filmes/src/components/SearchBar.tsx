interface Props{
    term: string,
    setTerm: React.Dispatch<React.SetStateAction<string>>;
}
function SearchBar({term, setTerm}: Props) {
    return (
        <div className="SearchBar">
            <input
                type="text"
                placeholder="Busque o filme aqui: "
                value={term}
                onChange={(e) => setTerm(e.target.value)}
            />
        </div>
    )
}

export default SearchBar;