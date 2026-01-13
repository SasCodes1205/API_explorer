
DECLARE @json NVARCHAR(MAX);
SELECT @json = 
(
    SELECT 
        m.MenuId,
        m.ModuleName,
        m.FormId,
        (
            SELECT 
                e.EndPointId,
                e.FormName,
                CONCAT(e.EndPointId, '_', e.FormId) AS EndpointFormKey,
                e.Method,
                e.Url,
                e.Description,
                (
                    SELECT 
                        a.AttributeId,
                        a.AttributeName,
                        a.DataType,
                        a.IsRequired,
                        a.Description
                    FROM [ENTUTIONQUEUE].[queue].[EndPointAttributes] a
                    WHERE a.EndPointId = e.EndPointId
                    FOR JSON PATH
                ) AS Attributes
            FROM [ENTUTIONQUEUE].[queue].[EndPoints] e
            INNER JOIN [ENTUTIONQUEUE].[queue].[Module] m2 ON e.FormId = m2.FormId
            WHERE e.FormId = m.FormId
            ORDER BY e.EndPointId ASC  -- order it by the endpointID in ascending orderrr !! NOTT WORKINGGG !!
            FOR JSON PATH
        ) AS Submodules
    FROM [ENTUTIONQUEUE].[queue].[Module] m
    WHERE EXISTS (
        SELECT 1 
        FROM [ENTUTIONQUEUE].[queue].[EndPoints] e 
        WHERE e.FormId = m.FormId
    )
    FOR JSON PATH, ROOT('Modules')
);
SELECT @json;
