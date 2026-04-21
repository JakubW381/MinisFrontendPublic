import { useEffect, useState } from "react";
import api from "../../../axios/Axios";

const Transactions = () => {
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const response = await api.get("/api/admin/users/transactions", {
                    withCredentials: true,
                });
                setTransactions(response.data);
            } catch (err) {
                console.error("Błąd podczas pobierania transakcji:", err);
            }
        };
        fetchTransactions();
    }, []);

    return (
        <section id="transactions">
            {transactions.map(({ first, second }) => (
                <div key={first.id} className="transaction">
                    <h2>Użytkownik: {second.username}</h2>
                    <p>Email: {second.email}</p>

                    {Array.isArray(first.transactionItems) &&
                        first.transactionItems.map(transactionItem => (
                            <div key={transactionItem.id} className="transaction-item">
                                <h3>{transactionItem.title}</h3>
                                <p>{transactionItem.description}</p>
                                <img
                                    src={transactionItem.images?.[0] ?? "https://via.placeholder.com/150"}
                                    alt="Obraz przedmiotu"
                                />
                                <p>Cena: {transactionItem.price}</p>
                            </div>
                        ))}

                    <h3>Suma transakcji: {first.totalAmount}</h3>
                    <p>Data: {new Date(first.transactionDate).toLocaleString()}</p>
                    <hr />
                </div>
            ))}
        </section>
    );
};

export default Transactions;
