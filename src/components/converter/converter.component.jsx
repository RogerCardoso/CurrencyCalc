import React, { useState, useEffect } from 'react';
import './converter.styles.scss';
import Calculator from '../calculator/calculator.component.jsx';

const Converter = () => {
    const [rates, setRates] = useState({});
    const [isLoaded, setIsLoaded] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        amount: '',
        currency: 'USD',
        convertTo: 'EUR',
        formReady: false
    });

       useEffect(() => {
        fetch('https://api.exchangerate-api.com/v4/latest/USD')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to fetch exchange rates.');
                }
                return response.json();
            })
            .then((data) => {
                setRates(data.rates);
                setIsLoaded(true);
            })
            .catch((err) => {
                setError(err.message);
                setIsLoaded(true);
            });
    }, []);


    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
            formReady: false // Reset result display until the form is submitted again
        }));
    };

    const handleSwapCurrencies = () => {
        setFormData((prev) => ({
            ...prev,
            currency: prev.convertTo,
            convertTo: prev.currency,
            formReady: Boolean(prev.amount)
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setFormData((prev) => ({
            ...prev,
            formReady: true
        }));
    };

    if (!isLoaded) {
        return <div className="status-message">Loading exchange rates...</div>;
    }

    if (error) {
        return <div className="status-message error">Error: {error}</div>;
    }

    const currencyOptions = Object.keys(rates);

    return (
        <div className="component-container">
            <form className="converter-form" onSubmit={handleSubmit}>
                <div className="input-div">
                    <label htmlFor="amount">Amount</label>
                    <input
                        id="amount"
                        name="amount"
                        value={formData.amount}
                        type="number"
                        min="0.01"
                        step="0.01"
                        placeholder="1000"
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-div">
                    <label htmlFor="currency">From</label>
                    <select
                        id="currency"
                        name="currency"
                        value={formData.currency}
                        onChange={handleChange}
                    >
                        {currencyOptions.map((code) => (
                            <option key={code} value={code}>
                                {code}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="button"
                    className="swap-button"
                    onClick={handleSwapCurrencies}
                    title="Swap currencies"
                    aria-label="Swap currencies"
                >
                    ⇄
                </button>

                <div className="input-div">
                    <label htmlFor="convertTo">To</label>
                    <select
                        id="convertTo"
                        name="convertTo"
                        value={formData.convertTo}
                        onChange={handleChange}
                    >
                        {currencyOptions.map((code) => (
                            <option key={code} value={code}>
                                {code}
                            </option>
                        ))}
                    </select>
                </div>

                <button className="button" type="submit">
                    Convert
                </button>
            </form>

            <Calculator calc={{ ...formData, rates, isLoaded }} />
        </div>
    );
};

export default Converter;