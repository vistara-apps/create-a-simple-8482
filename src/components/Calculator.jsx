import React, { useState } from 'react';
import Display from './Display';
import Button from './Button';
import './Calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleButtonClick = (value) => {
    if (value === 'C') {
      clear();
    } else if (value === '+/-') {
      setDisplay(String(parseFloat(display) * -1));
    } else if (value === '%') {
      setDisplay(String(parseFloat(display) / 100));
    } else if (value === '.') {
      inputDecimal();
    } else if (['+', '-', '×', '÷', '='].includes(value)) {
      performOperation(value);
    } else {
      inputNumber(value);
    }
  };

  return (
    <div className="calculator">
      <Display value={display} />
      <div className="calculator-buttons">
        <div className="button-row">
          <Button onClick={() => handleButtonClick('C')} className="function">C</Button>
          <Button onClick={() => handleButtonClick('+/-')} className="function">+/-</Button>
          <Button onClick={() => handleButtonClick('%')} className="function">%</Button>
          <Button onClick={() => handleButtonClick('÷')} className="operator">÷</Button>
        </div>
        <div className="button-row">
          <Button onClick={() => handleButtonClick('7')} className="number">7</Button>
          <Button onClick={() => handleButtonClick('8')} className="number">8</Button>
          <Button onClick={() => handleButtonClick('9')} className="number">9</Button>
          <Button onClick={() => handleButtonClick('×')} className="operator">×</Button>
        </div>
        <div className="button-row">
          <Button onClick={() => handleButtonClick('4')} className="number">4</Button>
          <Button onClick={() => handleButtonClick('5')} className="number">5</Button>
          <Button onClick={() => handleButtonClick('6')} className="number">6</Button>
          <Button onClick={() => handleButtonClick('-')} className="operator">-</Button>
        </div>
        <div className="button-row">
          <Button onClick={() => handleButtonClick('1')} className="number">1</Button>
          <Button onClick={() => handleButtonClick('2')} className="number">2</Button>
          <Button onClick={() => handleButtonClick('3')} className="number">3</Button>
          <Button onClick={() => handleButtonClick('+')} className="operator">+</Button>
        </div>
        <div className="button-row">
          <Button onClick={() => handleButtonClick('0')} className="number zero">0</Button>
          <Button onClick={() => handleButtonClick('.')} className="number">.</Button>
          <Button onClick={() => handleButtonClick('=')} className="operator">=</Button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;