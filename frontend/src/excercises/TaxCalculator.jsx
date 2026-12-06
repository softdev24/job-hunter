import { toRupees } from "inr-converter"
import { useEffect, useMemo, useState } from "react";

function TaxCalculator(){
    "use no memo"
    console.log('render');

    useEffect(() => {
        console.log('MOUNT');
        return () => console.log('UNMOUNT');
    }, []);


    function calculateTax(income){
        console.log('calculateTax called')

        return income > 700000 ? income * 0.1 : 0;
    }

    const [name, setName] = useState('Atul')
    const [salary, setSalary] = useState(2500000)

    const tax = useMemo(()=>calculateTax(salary), [salary])

    // const tax = calculateTax(salary)

    return (
        <>
            <input value={name} onChange={(e)=>setName(e.target.value)} />
            <input value={salary} onChange={(e)=>setSalary(e.target.value)} />
            <h1>Tax: {toRupees(tax)}</h1>
        </>
    )
}

export default TaxCalculator