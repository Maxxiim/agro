import styles from "../form.module.scss";

interface FormSuccessProps {
  title: string;
  text: string;
}

function FormSuccess({ title, text }: FormSuccessProps) {
  return (
    <div className={styles.success} role="status">
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  );
}

export default FormSuccess;
