import React, {useState} from 'react';
import {ScrollView, View, Text, TouchableOpacity, Image, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';

//Define own Question component with appropriate parameters and display
const QuizQuestion = ({id, question, image, options, selectedValue, onValueChange}) => {
    return (
        <View style={{marginTop: 10, marginBottom: 10}}>
            <Image
                source={image}
                style={{width: 400, height: 300}}
            />
            <Text>{question}</Text>
            <Picker
                selectedValue={selectedValue}
                onValueChange={(value) => onValueChange(id, value)}
                style={{height: 60}}
            >
                <Picker.Item label="Choose the Answer" value="" color="#999" />
                {options.map((option, index) => (
                    <Picker.Item
                        key={index}
                        label={option.label}
                        value={option.value}
                    />
                ))}
            </Picker>
        </View>
    );
};

const QuizApp = () => {
    // Declare necessary State variables
    const [answers, setAnswers] = useState({});

    // Handling answer selection
    const handleAnswerSelect = (questionId, answer) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: answer
        }));
    };

    const calculateScore = () => {
        let correctCount = 0;

        // Check answers for each question
        if (answers[1] === 'Fig') correctCount++;
        if (answers[2] === 'kadsura') correctCount++;
        if (answers[3] === 'August Melon') correctCount++;

        let result = '';
        if (correctCount === 3) {
            result = 'Well Done🎉 - 3/3 Correct!';
        } else if (correctCount === 2) {
            result = 'Good!👍 - 2/3 Correct!';
        } else if (correctCount === 1) {
            result = 'OK!💪 - 1/3 Correct!';
        } else {
            result = 'Try Again - 0/3 Correct';
        }

        Alert.alert('Quiz Results', result);
    };

    return (
        <ScrollView style={{marginTop: 40, marginBottom: 50}}>
            <Text style={{fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20}}>
                Fruit Identification Quiz
            </Text>

            <QuizQuestion
                id={1}
                image={{uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfteJ5uuyzdBFsUJmSBPWklhlV1fRwSzIfYw&s'}}
                question='Q1 What is this fruit?'
                options={[
                    { label: 'Fig', value: 'Fig' },
                    { label: 'kadsura', value: 'kadsura' },
                    { label: 'August Melon', value: 'August Melon' }
                ]}
                selectedValue={answers[1] || ''}
                onValueChange={handleAnswerSelect}
            />
            <QuizQuestion
                id={2}
                image={{uri: 'https://jurassicplants.co.uk/cdn/shop/files/Kadsuracoccinea_3_240x.jpg?v=1697706950'}}
                question='Q2 What is this fruit?'
                options={[
                    { label: 'Fig', value: 'Fig' },
                    { label: 'kadsura', value: 'kadsura' },
                    { label: 'August Melon', value: 'August Melon' }
                ]}
                selectedValue={answers[2] || ''}
                onValueChange={handleAnswerSelect}
            />
            <QuizQuestion
                id={3}
                image={{uri: 'https://mm-live-21.slatic.net/kf/Sb8b9d34c78fc4e5bb23a438176a6d6e0i.jpg'}}
                question='Q3 What is this fruit?'
                options={[
                    { label: 'Fig', value: 'Fig' },
                    { label: 'kadsura', value: 'kadsura' },
                    { label: 'August Melon', value: 'August Melon' }
                ]}
                selectedValue={answers[3] || ''}
                onValueChange={handleAnswerSelect}
            />

            <TouchableOpacity
                style={{
                    margin: 5,
                    backgroundColor: 'deepskyblue',
                    height: 50,
                    borderRadius: 5,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: 20
                }}
                onPress={calculateScore}
            >
                <Text style={{fontSize: 20, color: 'white', fontWeight: 'bold'}}>SUBMIT ANSWERS</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

export default QuizApp;