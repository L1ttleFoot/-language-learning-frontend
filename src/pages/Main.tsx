import {useQuery} from '@tanstack/react-query';
import axios from 'axios';
import {useState} from 'react';

import {Settings} from '../components/Settings/Settings';
import type {WordPair} from '../types';
import styles from './Main.module.css';
import {Word} from './Word/Word';

export const Main = () => {
	const BASE_URL = import.meta.env.DEV
		? 'http://localhost:8080'
		: 'https://language-learning-backend-omega.vercel.app';

	const getWord = async (): Promise<WordPair> => {
		const response = await axios.get(`${BASE_URL}/api/word`);

		return response.data;
	};

	const {data, refetch, isFetching} = useQuery({queryKey: ['wordPair'], queryFn: getWord});

	const [word, setWord] = useState('');
	const [check, setCheck] = useState<boolean | undefined>(undefined);
	const [answer, setAnswer] = useState(false);

	if (!data) {
		return <div>Ошибка</div>;
	}

	const handleCheck = () => {
		if (word.toLowerCase() === data?.wordRussian.toLowerCase()) {
			setCheck(true);
			setTimeout(() => {
				refetch();
				setCheck(undefined);
				setWord('');
			}, 1500);
		} else {
			setCheck(false);
		}
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setWord(e.target.value);
	};

	const handleNext = () => {
		refetch();
		setWord('');
		setAnswer(false);
		setCheck(undefined);
	};

	const handleAnswer = () => {
		setAnswer(true);
		setWord(data?.wordRussian);
	};

	return (
		<div className={styles.main}>
			<div className={styles.wordWrapper}>
				<Word data={data} isLoading={isFetching} check={check} />
			</div>
			<input
				name="word"
				className={styles.wordInput}
				value={word}
				onChange={(e) => handleChange(e)}
				readOnly={answer}
			/>

			<div className={styles.buttonsWrapper}>
				<button type="button" disabled={answer} className={styles.button} onClick={handleCheck}>
					Проверить
				</button>
				<button type="button" className={styles.button} onClick={handleNext}>
					Пропустить
				</button>
			</div>

			<button type="button" className={styles.button} onClick={handleAnswer}>
				Показать ответ
			</button>

			<Settings />
		</div>
	);
};
