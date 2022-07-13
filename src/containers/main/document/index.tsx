import React, { useEffect } from "react";
import { useFetch } from "hooks";
import { DOCUMENTS } from "modules/endpoints";
import { IDocument } from "types/documents";
import { Document } from "components/main/documents";

const DocumentContainer: React.FC<{ code: string }> = (props: {
  code: string;
}) => {
  const { response: documentRes, performFetch: documentPFetch } =
    useFetch(DOCUMENTS);
  const { data } = documentRes;
  const documentProps: IDocument = data
    ? (data.data as IDocument)
    : ({} as IDocument);

  useEffect(() => {
    documentPFetch({
      parameters: { codeDocument: props.code },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [documentPFetch]);

  return <Document {...documentProps} />;
};

export default DocumentContainer;
