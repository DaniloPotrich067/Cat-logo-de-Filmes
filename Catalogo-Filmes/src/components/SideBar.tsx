import { genres } from "../utils/genres";

interface Props {
    setGenre: React.Dispatch<
        React.SetStateAction<number | null>
    >;
}

function SideBar({ setGenre }: Props) {

    return (
        <div className="SideBar">

            {Object.entries(genres).map(([id, nome]) => (

                <button
                    key={id}
                    onClick={() => setGenre(Number(id))}
                >
                    {nome}
                </button>
            ))}
            <button onClick={() => setGenre(null)}>Todos</button>
        </div>
    );
}

export default SideBar;