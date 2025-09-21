import styles from './CheckBox.module.css';

interface Checkbox extends React.InputHTMLAttributes<HTMLInputElement> {
	label: string;
	handleChange: (checked: boolean) => void;
}

export const Checkbox = ({label, id, handleChange, checked}: Checkbox) => {
	return (
		<div className={styles['checkbox-container']}>
			<input
				id={id}
				type="checkbox"
				checked={checked}
				onChange={(e) => handleChange(e.target.checked)}
			/>
			<label htmlFor={id}>{label}</label>
		</div>
	);
};
