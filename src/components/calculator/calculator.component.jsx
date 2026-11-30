import React from 'react';
import './calculator.styles.scss';

const Calculator = ({ calc }) => {
    const { amount, currency, convertTo, rates, formReady } = calc;

    // Do not render anything until the user submits valid data
    if (!formReady || !amount || !rates) {
        return null;
    }

    const fromRate = rates[currency];
    const toRate = rates[convertTo];

    if (!fromRate || !toRate) {
        return null;
    }

    // Calculate unit exchange rate and total converted value
    const unitRate = toRate / fromRate;
    const convertedAmount = Number(amount) * unitRate;

    const formatNumber = (value, decimals = 2) => {
        return new Intl.NumberFormat('en-US', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(value);
    };

    return (
        <div className="calculator">
            <p className="result-main">
                {formatNumber(amount)} {currency} ={' '}
                <strong>
                    {formatNumber(convertedAmount)} {convertTo}
                </strong>
            </p>
            <p className="result-rate">
                1 {currency} = {formatNumber(unitRate, 4)} {convertTo}
            </p>
        </div>
    );
};

export default Calculator;
