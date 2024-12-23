import './styles.css';

interface TitlePageProps {
    title: string
}

export const TitlePage: React.FC<TitlePageProps> = (props) => {
    return <h2 className="TitlePage">{props.title}</h2>
}
 
