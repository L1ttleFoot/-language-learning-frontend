import {useState} from 'react';

export const useModal = () => {
	const [isOpen, setIsOpen] = useState(false);

	function toggleOpen() {
		setIsOpen((prev) => !prev);
	}

	return {isOpen, toggleOpen};
};
