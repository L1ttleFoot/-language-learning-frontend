import {useSettings} from '../../store/SettingsStore';
import type {WordPair} from '../../types';
import styles from './Word.module.css';

interface WordProps {
	data: WordPair | undefined;
	isLoading: boolean;
	check: boolean | undefined;
}

export const Word = ({data, isLoading, check}: WordProps) => {
	const {vowels} = useSettings();

	if (isLoading) {
		return <div className={styles.loading} />;
	}

	return (
		<>
			<div className={styles.word} data-check={check}>
				{vowels && data?.wordHebrewVowel ? data?.wordHebrewVowel : data?.wordHebrew}
			</div>

			{/* <div className={styles.wordBlock}>{data?.wordHebrew}</div> */}
		</>
	);
};
