<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:output method="html" indent="yes" />

  <xsl:template match="/">
    <html>
      <head>
        <title>Projects – XML + XSLT View</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #0b1120;
            color: #e5e7eb;
          }
          h1 {
            text-align: center;
          }
          table {
            width: 80%;
            margin: 20px auto;
            border-collapse: collapse;
          }
          th, td {
            border: 1px solid #4b5563;
            padding: 8px 10px;
          }
          th {
            background: #111827;
          }
          tr:nth-child(even) {
            background: #020617;
          }
        </style>
      </head>
      <body>
        <h1>
          <xsl:text>Project List – </xsl:text>
          <xsl:value-of select="portfolio/owner/name"/>
        </h1>
        <table>
          <tr>
            <th>Title</th>
            <th>Domain</th>
            <th>Role</th>
            <th>Tech</th>
            <th>Year</th>
          </tr>
          <xsl:for-each select="portfolio/projects/project">
            <tr>
              <td><xsl:value-of select="title"/></td>
              <td><xsl:value-of select="domain"/></td>
              <td><xsl:value-of select="role"/></td>
              <td><xsl:value-of select="tech"/></td>
              <td><xsl:value-of select="year"/></td>
            </tr>
          </xsl:for-each>
        </table>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
