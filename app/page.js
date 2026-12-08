import { Suspense } from "react";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

const URL_API_TABNEWS =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";
const URL_TABNEWS_OFICIAL = "https://www.tabnews.com.br";

const formatadorNumero = new Intl.NumberFormat("pt-BR");

const esqueletoTotal = (
  <div className={styles.estatistica} aria-busy="true">
    <span className={styles.carregando}>
      Consultando total de conteúdos publicados…
    </span>
  </div>
);

/**
 * Consulta o total de conteúdos publicados na API pública do TabNews
 * usando HEAD para evitar o download desnecessário do corpo JSON.
 */
async function buscarTotalConteudos() {
  try {
    const resposta = await fetch(URL_API_TABNEWS, {
      method: "HEAD",
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!resposta.ok) {
      return null;
    }

    const total = Number.parseInt(
      resposta.headers.get("x-pagination-total-rows") ?? "",
      10,
    );

    if (!Number.isInteger(total) || total < 0) {
      return null;
    }

    return total;
  } catch {
    return null;
  }
}

async function TotalConteudos() {
  const total = await buscarTotalConteudos();

  return (
    <div className={styles.estatistica}>
      {total !== null ? (
        <>
          <strong className={styles.estatisticaNumero}>
            {formatadorNumero.format(total)}
          </strong>
          <span className={styles.estatisticaRotulo}>
            conteúdos publicados no TabNews
          </span>
        </>
      ) : (
        <span className={styles.estatisticaRotulo}>
          Não foi possível consultar o total de conteúdos no momento.
        </span>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className={styles.pagina}>
      <section className={styles.cartao}>
        <span className={styles.etiqueta}>Em construção</span>
        <h1 className={styles.titulo}>Clone TabNews</h1>
        <p className={styles.descricao}>
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir conteúdos
          com valor concreto.
        </p>
        <Suspense fallback={esqueletoTotal}>
          <TotalConteudos />
        </Suspense>
        <a
          className={styles.linkOficial}
          href={URL_TABNEWS_OFICIAL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Acessar o TabNews oficial
        </a>
      </section>
    </main>
  );
}
