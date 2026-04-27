import { CSSProperties, useState } from 'react';
import { ArticleParamsForm } from '../article-params-form';
import { defaultArticleState } from '../../constants/articleProps';
import { Article } from '../article';
import styles from './app.module.scss';

type ArticleStyles = {
	font: string;
	fontSize: string;
	fontColor: string;
	backgroundColor: string;
	contentWidth: string;
};

export const App = () => {
	const [appStyle, setAppStyle] = useState({
		font: defaultArticleState.fontFamilyOption.value,
		fontSize: defaultArticleState.fontSizeOption.value,
		fontColor: defaultArticleState.fontColor.value,
		backgroundColor: defaultArticleState.backgroundColor.value,
		contentWidth: defaultArticleState.contentWidth.value,
	});

	const updateAppStyle = (newStyles: ArticleStyles) => {
		setAppStyle((prev) => ({ ...prev, ...newStyles }));
	};

	return (
		<main
			className={styles.main}
			style={
				{
					'--font-family': appStyle.font,
					'--font-size': appStyle.fontSize,
					'--font-color': appStyle.fontColor,
					'--container-width': appStyle.contentWidth,
					'--bg-color': appStyle.backgroundColor,
				} as CSSProperties
			}>
			<ArticleParamsForm onApply={updateAppStyle} />
			<Article />
		</main>
	);
};
