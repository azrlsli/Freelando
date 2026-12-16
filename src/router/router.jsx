import { createBrowserRouter } from "react-router-dom";
import SelecaoCliente from "../paginas/Cadastro/SelecaoCliente";
import LayoutBaseCadastro from "../paginas/Cadastro/LayoutBaseCadastro";
import LayoutBase from "../paginas/LayoutBase";

 const router = createBrowserRouter([
    {
        path: "/",
        element: <LayoutBase />,
        children: [
            {
                path: "cadastro",
                element: <LayoutBaseCadastro />,
                children: [
                    {
                        path: '',
                        element: <SelecaoCliente />,
                    },
                    {
                        path: "interesses",
                        element: <h1>Cadastro de cliente</h1>,
                    },
                    {
                        path: 'dados-pessoais',
                        element: <h1> Dados Pessoais</h1>
                    },
                    {
                        path: 'concluido',
                        element: <h1> Concluído </h1>
                    }
                ],
            },
        ],
    },
]);

export default router;