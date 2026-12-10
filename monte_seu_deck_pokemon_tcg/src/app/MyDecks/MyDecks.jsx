import CardDeck from "../../components/CardDeck/CardDeck";
import './MyDecks.css'
<<<<<<< Updated upstream
import Header from "../../components/Header";
import Footer from "../../components/Footer";
=======
import Footer from "../../components/Footer";
import Header from "../../components/Header";

>>>>>>> Stashed changes
const MyDecks = () => {


    const decksData = [
        {
            id: 1,
            title: 'Deck Dragapult ex',
            imgUrl: 'http://picsum.photos/500',
            imgAlt: 'Carta Dragapult ex',
        },
        {
            id: 2,
            title: 'Deck Blastoise ex',
            imgUrl: 'http://picsum.photos/500',
            imgAlt: 'Carta Blastoise ex',
        },
        {
            id: 3,
            title: 'Deck Gengar ex',
            imgUrl: 'http://picsum.photos/500',
            imgAlt: 'Carta Gengar ex',
        },
        {
            id: 4,
            title: 'Deck Mega Lucario ex',
            imgUrl: 'http://picsum.photos/500',
            imgAlt: 'Carta Mega Lucario  ex',
        },
        {
            id: 5,
            title: 'Deck Grimmsnarl ex',
            imgUrl: 'http://picsum.photos/500',
            imgAlt: 'Carta Grimmsnarl ex',
        },
        {
            id: 6,
            title: 'Deck Esconde-Some',
            imgUrl: 'http://picsum.photos/500',
            imgAlt: 'Carta Spiritomb',
        },
    ];

    const handleEditDeck = (id) => {
        console.log('Editar deck:', id);
    };

    const handleViewDeck = (id) => {
        console.log('Visualizar deck:', id);
    };

    const handleDeleteDeck = (id) => {
        console.log('Excluir deck:', id);
    };

    return (
        <div>
            <header>
                <Header />
            </header>

<<<<<<< Updated upstream
            <section className="my-decks-grid">
                {decksData.map((deck) => (
                    <CardDeck
                    key={deck.id}
                    id={deck.id}
                    title={deck.title}
                    imgUrl={deck.imgUrl}
                    imgAlt={deck.imgAlt}
                    onEdit={handleEditDeck}
                    onView={handleViewDeck}
                    onDelete={handleDeleteDeck}
                    />
                ))}
            </section>

=======
            <main>
                <section className="my-decks-grid">
                    {decksData.map((deck) => (
                        <CardDeck
                        key={deck.id}
                        id={deck.id}
                        title={deck.title}
                        imgUrl={deck.imgUrl}
                        imgAlt={deck.imgAlt}
                        onEdit={handleEditDeck}
                        onView={handleViewDeck}
                        onDelete={handleDeleteDeck}
                        />
                    ))}
                </section>
            </main>
            
>>>>>>> Stashed changes
            <footer>
                <Footer />
            </footer>
        </div>
        

    );
}

export default MyDecks;