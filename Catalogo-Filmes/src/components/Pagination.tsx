import type React from "react";

interface Props{
    page: number;
    setPage: React.Dispatch<React.SetStateAction<number>>;
};

function Pagination({page, setPage}: Props){
    return(
        <div className="Pagination">

            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                Anterior
            </button>
            <p>Página {page}</p>

            <button onClick={() => setPage(page + 1)}>
                Próxima
            </button>

        </div>
    )
}
export default Pagination;