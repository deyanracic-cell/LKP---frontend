import React, {useState} from "react";
import MenuForm from "../../../../components/undersupply/common/menu";

function MenuContainer(props: any) {

    const [parametersVisible, setParametersVisible] = useState(false);

    const handleClick = (e: any) => {
        //console.log('click ', e);

        switch (e.key) {
            case 'param':
                if (parametersVisible) return;
                setParametersVisible(true);
                break;
        }
    }

    return (
        <MenuForm
            handleClick={handleClick}
            parametersVisible={parametersVisible}
            setParametersVisible={setParametersVisible}
        />
    );
}

export default MenuContainer;