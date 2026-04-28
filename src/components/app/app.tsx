import { CSSProperties, useState } from 'react';
import { ArticleParamsForm } from '../article-params-form';
import {
	defaultArticleState,
	ArticleStateType,
} from '../../constants/articleProps';
import { Article } from '../article';
import styles from './app.module.scss';

export const App = () => {
	const [appStyle, setAppStyle] =
		useState<ArticleStateType>(defaultArticleState);

	const updateAppStyle = (newStyles: ArticleStateType) => {
		setAppStyle((prev) => ({ ...prev, ...newStyles }));
	};

	return (
		<main
			className={styles.main}
			style={
				{
					'--font-family': appStyle.fontFamilyOption.value,
					'--font-size': appStyle.fontSizeOption.value,
					'--font-color': appStyle.fontColor.value,
					'--container-width': appStyle.contentWidth.value,
					'--bg-color': appStyle.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm onApply={updateAppStyle} />
			<Article />
		</main>
	);
};
