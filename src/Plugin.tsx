import React, {useState, useEffect} from 'react'

interface IFormFieldPluginProps {
    values: Record<string, any>
    fieldsMetadata: Record<string, any>
    errors: Record<string, any>
    setFieldValue: (params: {fieldId: string; value: any}) => void
}


const Plugin = ({values, fieldsMetadata, errors, setFieldValue}: IFormFieldPluginProps) => {

    const [bmi, setBmi] = useState<number | null>(null)
    const [bmiCategory, setBmiCategory] = useState('')
    const [patientData, setPatientData] = useState({
        height: null as number | null,
        weight: null as number | null,
        gender: null as string | null,
        dateOfBirth: null as string | null,
        age: null as number | null
    })

    // Calcualte age from DOB
    const calculateAge = (dob: string): number | null => {
        if (!dob) return null
        const birthDate = new Date(dob)
        const today = new Date()
        let age = today.getFullYear() - birthDate.getFullYear()
        const monthDiff = today.getMonth() - birthDate.getMonth()
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--
        }

        return age
    }

    // Calculate BMI
    const calculateBMI = (weight: number, height: number): number | null => {
        if (!weight || !height || height === 0) return null
        const heightInMeters = height / 100
        const bmiValue = weight / (heightInMeters * heightInMeters)
        return parseFloat(bmiValue.toFixed(2))
    }

    // BMI Category
    const getBMICategory = (bmiValue: number, age: number | null): string => {
        if (!bmiValue) return ''

        if (!age || age >=18) {
            if (bmiValue < 18.5) return 'Underweight'
            if (bmiValue < 25) return 'Normal weight'
            if (bmiValue < 30) return 'Overweight'
            return 'Obese'
        }

        if (bmiValue < 14) return 'Severely underweight'
        if (bmiValue < 18) return 'Underweight'
        if (bmiValue < 25) return 'Normal weight'
        return 'Overweight'
    }

    // Calculate BMI when the value changes
    useEffect(() => {

        // Get values for height and weight
        const height = values.height ? parseFloat(values.height) : null
        const weight = values.weight ? parseFloat(values.weight) : null

        // @TODO: Get gender and dob from values
        let gender: string | null = null
        let dateOfBirth: string | null = null

        // Alternate options
        gender = values.gender || values.sex || null
        dateOfBirth = values.dateOfBirth || values.birthDate || null

        const age = calculateAge(dateOfBirth || '')
        const calculatedBMI = calculateBMI(weight || 0, height || 0)
        const category = getBMICategory(calculatedBMI || 0, age)

        setPatientData({
            height,
            weight,
            gender,
            dateOfBirth,
            age
        })
        setBmi(calculatedBMI)
        setBmiCategory(category)
    }, [values])

    return (
        <div style={{padding: 15, background: '#f3f4f6', borderRadius: 8}}>
            {/* Patient Information */}
            <div> Height: {patientData.height ? patientData.height : 'NA'}</div>
            <div> Weight: {patientData.weight ? patientData.weight : 'NA'}</div>
            <div> BMI: {bmi} </div>
            <div> BMI Category: {bmiCategory}</div>
        </div>
    )
}

export default Plugin