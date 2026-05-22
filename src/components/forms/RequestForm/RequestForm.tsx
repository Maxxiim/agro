import { useForm } from "react-hook-form";
import FormSuccess from "../FormSuccess/FormSuccess";
import type { RequestFormData } from "../formTypes";
import styles from "../form.module.scss";

interface RequestFormProps {
  equipmentTitle?: string;
}

function RequestForm({ equipmentTitle }: RequestFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm<RequestFormData>({
    defaultValues: { name: "", phone: "", email: "", comment: "" },
  });

  const onSubmit = (data: RequestFormData) => {
    console.log(data);
    reset();
  };

  if (isSubmitSuccessful) {
    return (
      <FormSuccess
        title="Запрос принят!"
        text="Мы перезвоним и уточним детали по технике."
      />
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      {equipmentTitle && (
        <p className={styles.equipmentHint}>
          Техника: <strong>{equipmentTitle}</strong>
        </p>
      )}
      <div className={styles.field}>
        <label htmlFor="req-name">Имя *</label>
        <input
          id="req-name"
          {...register("name", {
            required: "Укажите имя",
            minLength: { value: 2, message: "Укажите имя" },
          })}
        />
        {errors.name && (
          <span className={styles.error}>{errors.name.message}</span>
        )}
      </div>
      <div className={styles.field}>
        <label htmlFor="req-phone">Телефон *</label>
        <input
          id="req-phone"
          type="tel"
          {...register("phone", {
            required: "Укажите телефон",
            minLength: { value: 10, message: "Укажите телефон" },
          })}
        />
        {errors.phone && (
          <span className={styles.error}>{errors.phone.message}</span>
        )}
      </div>
      <div className={styles.field}>
        <label htmlFor="req-email">Email</label>
        <input
          id="req-email"
          type="email"
          {...register("email", {
            validate: (value) => {
              if (!value.trim()) return true;
              return /\S+@\S+\.\S+/.test(value) || "Укажите корректный email";
            },
          })}
        />
        {errors.email && (
          <span className={styles.error}>{errors.email.message}</span>
        )}
      </div>
      <div className={styles.field}>
        <label htmlFor="req-comment">Комментарий</label>
        <textarea id="req-comment" rows={3} {...register("comment")} />
      </div>
      <button type="submit" className={styles.submit} disabled={isSubmitting}>
        {isSubmitting ? "Отправка…" : "Запросить консультацию"}
      </button>
    </form>
  );
}

export default RequestForm;
