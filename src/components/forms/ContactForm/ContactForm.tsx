import { useForm } from "react-hook-form";
import FormSuccess from "../FormSuccess/FormSuccess";
import type { ContactFormData } from "../formTypes";
import styles from "../form.module.scss";

interface ContactFormProps {
  onSuccess?: () => void;
}

function ContactForm({ onSuccess }: ContactFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm<ContactFormData>({
    defaultValues: { name: "", phone: "", email: "", message: "" },
  });

  const onSubmit = (data: ContactFormData) => {
    console.log(data);
    reset();
    onSuccess?.();
  };

  if (isSubmitSuccessful) {
    return (
      <FormSuccess
        title="Заявка отправлена!"
        text="Менеджер свяжется с вами в ближайшее время."
      />
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.field}>
        <label htmlFor="contact-name">Имя *</label>
        <input
          id="contact-name"
          {...register("name", {
            required: "Укажите имя",
            minLength: { value: 2, message: "Укажите имя" },
          })}
          autoComplete="name"
        />
        {errors.name && (
          <span className={styles.error}>{errors.name.message}</span>
        )}
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-phone">Телефон *</label>
        <input
          id="contact-phone"
          type="tel"
          {...register("phone", {
            required: "Укажите корректный телефон",
            minLength: { value: 10, message: "Укажите корректный телефон" },
            pattern: {
              value: /^[\d\s+()-]+$/,
              message: "Некорректный формат телефона",
            },
          })}
          autoComplete="tel"
        />
        {errors.phone && (
          <span className={styles.error}>{errors.phone.message}</span>
        )}
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          type="email"
          {...register("email", {
            validate: (value) => {
              if (!value.trim()) return true;
              return /\S+@\S+\.\S+/.test(value) || "Укажите корректный email";
            },
          })}
          autoComplete="email"
        />
        {errors.email && (
          <span className={styles.error}>{errors.email.message}</span>
        )}
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-message">Сообщение *</label>
        <textarea
          id="contact-message"
          rows={4}
          {...register("message", {
            required: "Укажите сообщение",
            minLength: { value: 10, message: "Сообщение слишком короткое" },
          })}
        />
        {errors.message && (
          <span className={styles.error}>{errors.message.message}</span>
        )}
      </div>
      <button type="submit" className={styles.submit} disabled={isSubmitting}>
        {isSubmitting ? "Отправка…" : "Отправить"}
      </button>
    </form>
  );
}

export default ContactForm;
