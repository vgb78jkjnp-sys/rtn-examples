FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["NuGet.config", "PartService.csproj", "./"]
COPY SharedPackages/ ./SharedPackages/
RUN dotnet restore "PartService.csproj"
COPY . .
RUN dotnet publish "PartService.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
ENV ASPNETCORE_HTTP_PORTS=80
COPY --from=build /app/publish .
# NokPa.Framework alpha.4 builds BEAN-INF with a backslash; on Linux that is a literal path segment.
RUN mkdir -p '/app/App_Data\BEAN-INF' \
    && cp -f /app/App_Data/BEAN-INF/*.xml '/app/App_Data\BEAN-INF/'
ENTRYPOINT ["dotnet", "PartService.dll"]
